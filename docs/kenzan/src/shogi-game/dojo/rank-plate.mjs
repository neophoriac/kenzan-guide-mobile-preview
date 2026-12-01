import ui from './copy/ui.mjs';

const rank = ui.path.rank;
const chapterCount = 12;

function node(document, tag, role, text) {
  const element = document.createElement(tag);
  element.setAttribute('data-dojo-rank-' + role, '');
  if (text) element.textContent = text;
  return element;
}

export function renderRankPlate(document, cleared) {
  const plate = node(document, 'section', 'plate');
  plate.setAttribute('aria-label', rank.label);

  const tag = node(document, 'span', 'tag', rank.kanji({ cleared }));
  tag.setAttribute('aria-hidden', 'true');
  tag.lang = 'ja';

  const main = node(document, 'div', 'main');
  const label = node(document, 'span', 'meta', rank.label);
  const name = node(document, 'span', 'name');
  const rankName = rank.name({ cleared });
  const numeral = rankName.split('-')[0];
  name.append(node(document, 'span', 'numeral', numeral), rankName.slice(numeral.length));

  const next = cleared < chapterCount ? rank.next({ rank: rank.name({ cleared: cleared + 1 }) }) : rank.top;
  const progress = node(document, 'span', 'meta', rank.progress({ cleared }) + ' · ' + next);

  progress.setAttribute('data-dojo-rank-progress', '');

  const ladder = node(document, 'span', 'ladder');
  ladder.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < chapterCount; index++) {
    const rung = node(document, 'span', 'rung');
    rung.toggleAttribute('data-dojo-rank-cleared', index < cleared);
    ladder.append(rung);
  }
  main.append(label, name, progress, ladder);
  plate.append(tag, main);
  return plate;
}

