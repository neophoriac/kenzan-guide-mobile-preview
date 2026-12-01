import { verticalReleaseTarget } from '../../atlas/gesture-math.js';

/**
 * Select a stop for a release. Offsets and velocity point down, using CSS pixels
 * and CSS pixels per millisecond. A flick advances once from its starting stop.
 */
export function phoneCardStop(stops, from, offset, velocity) {
  const { expanded, reading, peek } = stops;
  if (expanded === peek) return from === 'expanded' ? 'expanded' : 'peek';
  const available = expanded < reading && reading < peek
    ? ['expanded', 'reading', 'peek']
    : ['expanded', 'peek'];
  const nearest = position => available.reduce((best, name) => {
    const distance = Math.abs(stops[name] - position);
    const previous = Math.abs(stops[best] - position);
    return distance < previous || (distance === previous && name === from) ? name : best;
  });

  // At Atlas's open endpoint only a positive flick releases toward closed.
  const flick = verticalReleaseTarget(0, 1, Math.abs(velocity)) === 'closed';
  if (!flick) return nearest(offset);

  const start = available.includes(from) ? from : nearest(stops[from] ?? offset);
  const index = available.indexOf(start) + Math.sign(velocity);
  return available[Math.max(0, Math.min(available.length - 1, index))];
}
