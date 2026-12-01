// Pure shared search policy. Hosts own records, filters, selection and rendering.
// Prepare stable documents once; score only eligible candidates on each query.
export function foldSearchText(value) {
  return String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'").toLowerCase().replace(/\s+/g, ' ').trim();
}

const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const boundary = '[^\\p{L}\\p{N}_]';
const wordPattern = (term, end = true) => new RegExp(`(^|${boundary})${escapePattern(term)}${end ? `(?=$|${boundary})` : ''}`, 'u');

export function createSearchQuery(value) {
  const text = foldSearchText(value);
  const terms = [...new Set(text.split(' ').filter(term => term.length > 0))];
  return { text, terms, phrase: wordPattern(text),
    tokens: terms.map(term => ({ term, whole: wordPattern(term), prefix: wordPattern(term, false) })) };
}

export function createSearchDocument(title, text = '') {
  const name = foldSearchText(title), body = foldSearchText(text);
  return { title: name, body, text: name + (body ? ' ' + body : '') };
}

// Lower values are better. Phrase/whole-word quality takes priority over field
// location: "old man" in a description beats "gold" plus "woman" in a title.
// A single incomplete word instead favors name autocomplete ("ada" -> Adamantine).
export function scoreSearchDocument(document, value) {
  const query = typeof value === 'string' ? createSearchQuery(value) : value;
  if (!query.text) return [0, 0, 0, 0, 0, 0];
  if (!query.terms.every(term => document.text.includes(term))) return null;
  const titleWhole = query.tokens.filter(token => token.whole.test(document.title)).length;
  const titlePrefix = query.tokens.filter(token => token.prefix.test(document.title)).length;
  let tier;
  if (document.title === query.text) tier = 0;
  else if (query.terms.length === 1) {
    const token = query.tokens[0];
    tier = titleWhole ? 1 : titlePrefix ? 2 : token.whole.test(document.body) ? 3
      : token.prefix.test(document.body) ? 4 : document.title.includes(query.text) ? 5 : 6;
  } else {
    tier = query.phrase.test(document.title) ? 1 : query.phrase.test(document.body) ? 2
      : query.tokens.every(token => token.whole.test(document.text)) ? 3
      : query.tokens.every(token => token.prefix.test(document.text)) ? 4 : 5;
  }
  // Field coverage and focused records break equal-quality ties. Do not count
  // repetition as extra relevance or let a large parent section win by length.
  return [tier, -titleWhole, -titlePrefix, query.terms.filter(term => !document.title.includes(term)).length,
    titlePrefix ? document.title.length : document.body.length, document.body.length];
}

export function compareSearchScores(left, right) {
  for (let index = 0; index < Math.max(left.length, right.length); index++) {
    const difference = (left[index] ?? 0) - (right[index] ?? 0);
    if (difference) return difference;
  }
  return 0;
}

export function rankSearchRecords(records, value, {
  getDocument = record => record.searchDocument ?? createSearchDocument(record.name ?? record.title ?? '', record.search ?? ''),
  compare = () => 0,
} = {}) {
  const query = typeof value === 'string' ? createSearchQuery(value) : value;
  if (!query.text) return [...records];
  return records.map((record, index) => ({ record, index, score: scoreSearchDocument(getDocument(record), query) }))
    .filter(entry => entry.score !== null)
    .sort((a, b) => compareSearchScores(a.score, b.score) || compare(a.record, b.record) || a.index - b.index)
    .map(entry => entry.record);
}

// Offset in already folded text, for choosing a useful snippet. It uses the
// same boundary rules as ranking and never changes the supplied text or query.
export function searchMatchOffset(text, value) {
  const query = typeof value === 'string' ? createSearchQuery(value) : value;
  const position = match => match ? match.index + match[1].length : undefined;
  const phrase = position(query.phrase.exec(text));
  if (phrase !== undefined) return phrase;
  for (const kind of ['whole', 'prefix']) {
    const offsets = query.tokens.map(token => position(token[kind].exec(text))).filter(at => at !== undefined);
    if (offsets.length) return Math.min(...offsets);
  }
  const offsets = query.terms.map(term => text.indexOf(term)).filter(at => at >= 0);
  return offsets.length ? Math.min(...offsets) : 0;
}
