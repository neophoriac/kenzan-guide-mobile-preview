export const REVIEW_DAYS = Object.freeze([1, 3, 7]);
const DAY = 86_400_000;

export function reviewBox(previous, clean) {
  return clean ? Math.min(REVIEW_DAYS.length, (previous || 0) + 1) : 1;
}

export function dueAt(record) {
  return record.reviewBox && record.reviewedAt != null
    ? record.reviewedAt + REVIEW_DAYS[record.reviewBox - 1] * DAY : Infinity;
}

export function dueSkills(skills, getRecord, now) {
  return skills.map(skill => ({ skill, due: dueAt(getRecord(skill.id)) }))
    .filter(({ due }) => due <= now).sort((a, b) => a.due - b.due).map(({ skill }) => skill);
}
